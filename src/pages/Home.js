import { useEffect, useState } from 'react';
import { useHistory } from 'react-router-dom';
import { alchemy } from '../alchemy';

function Home() {
  const [blocks, setBlocks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchHash, setSearchHash] = useState('');
  const [error, setError] = useState('');
  const history = useHistory();

  useEffect(() => {
    async function getLatestBlocks() {
      try {
        const latestBlockNumber = await alchemy.core.getBlockNumber();
        const blockPromises = [];
        
        // Fetch the last 10 blocks
        for (let i = 0; i < 10; i++) {
          blockPromises.push(alchemy.core.getBlock(latestBlockNumber - i));
        }
        
        const blockData = await Promise.all(blockPromises);
        setBlocks(blockData);
        setLoading(false);
      } catch (err) {
        console.error('Error fetching blocks:', err);
        setError('Failed to fetch blocks');
        setLoading(false);
      }
    }

    getLatestBlocks();
  }, []);

  const handleBlockClick = (blockNumber) => {
    history.push(`/block/${blockNumber}`);
  };

  const handleSearch = (e) => {
    e.preventDefault();
    if (searchHash.trim()) {
      // Check if it's a block number or hash
      if (searchHash.startsWith('0x')) {
        history.push(`/block/${searchHash}`);
      } else if (!isNaN(searchHash)) {
        history.push(`/block/${searchHash}`);
      } else {
        setError('Please enter a valid block number or hash');
      }
    }
  };

  const formatTimestamp = (timestamp) => {
    return new Date(timestamp * 1000).toLocaleString();
  };

  const truncateHash = (hash) => {
    if (!hash) return '';
    return `${hash.slice(0, 10)}...${hash.slice(-8)}`;
  };

  if (loading) {
    return (
      <div className="loading-container">
        <div className="loader"></div>
        <p>Loading latest blocks...</p>
      </div>
    );
  }

  return (
    <div className="home-container">
      <h1>🔍 Ethereum Block Explorer</h1>
      
      {/* Search Bar */}
      <form onSubmit={handleSearch} className="search-form">
        <input
          type="text"
          placeholder="Search by block number or hash (e.g., 0x...)"
          value={searchHash}
          onChange={(e) => {
            setSearchHash(e.target.value);
            setError('');
          }}
          className="search-input"
        />
        <button type="submit" className="search-button">
          Search
        </button>
      </form>
      
      {error && <p className="error-message">{error}</p>}

      {/* Latest Blocks */}
      <div className="blocks-section">
        <h2>📦 Latest Blocks</h2>
        <div className="blocks-table">
          <div className="table-header">
            <span>Block</span>
            <span>Hash</span>
            <span>Transactions</span>
            <span>Gas Used</span>
            <span>Time</span>
          </div>
          {blocks.map((block) => (
            <div 
              key={block.number} 
              className="table-row"
              onClick={() => handleBlockClick(block.number)}
            >
              <span className="block-number">#{block.number}</span>
              <span className="block-hash">{truncateHash(block.hash)}</span>
              <span>{block.transactions.length} txns</span>
              <span>{(block.gasUsed.toNumber() / 1e6).toFixed(2)}M</span>
              <span>{formatTimestamp(block.timestamp)}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export default Home;
