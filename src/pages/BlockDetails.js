import { useEffect, useState } from 'react';
import { useParams, useHistory } from 'react-router-dom';
import { alchemy } from '../alchemy';

function BlockDetails() {
  const { blockId } = useParams();
  const history = useHistory();
  const [block, setBlock] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [showTransactions, setShowTransactions] = useState(false);

  useEffect(() => {
    async function getBlockDetails() {
      try {
        setLoading(true);
        setError('');
        
        // blockId can be a number or a hash
        const blockParam = blockId.startsWith('0x') ? blockId : parseInt(blockId);
        const blockData = await alchemy.core.getBlock(blockParam);
        
        if (!blockData) {
          setError('Block not found');
          setLoading(false);
          return;
        }
        
        setBlock(blockData);
        setLoading(false);
      } catch (err) {
        console.error('Error fetching block:', err);
        setError('Failed to fetch block details. Please check the block number or hash.');
        setLoading(false);
      }
    }

    getBlockDetails();
  }, [blockId]);

  const formatTimestamp = (timestamp) => {
    const date = new Date(timestamp * 1000);
    return date.toLocaleString();
  };

  const formatGas = (gas) => {
    if (!gas) return '0';
    const num = typeof gas === 'object' ? gas.toNumber() : gas;
    return num.toLocaleString();
  };

  const formatEther = (wei) => {
    if (!wei) return '0';
    const num = typeof wei === 'object' ? wei.toString() : wei;
    return (parseInt(num) / 1e18).toFixed(6);
  };

  const formatGwei = (wei) => {
    if (!wei) return '0';
    const num = typeof wei === 'object' ? wei.toString() : wei;
    return (parseInt(num) / 1e9).toFixed(2);
  };

  if (loading) {
    return (
      <div className="loading-container">
        <div className="loader"></div>
        <p>Loading block details...</p>
      </div>
    );
  }

  if (error) {
    return (
      <div className="error-container">
        <h2>❌ Error</h2>
        <p>{error}</p>
        <button onClick={() => history.push('/')} className="back-button">
          ← Back to Home
        </button>
      </div>
    );
  }

  return (
    <div className="block-details-container">
      <button onClick={() => history.push('/')} className="back-button">
        ← Back to Home
      </button>
      
      <h1>📦 Block #{block.number}</h1>
      
      <div className="details-grid">
        {/* Block Overview */}
        <div className="detail-card overview-card">
          <h2>📋 Overview</h2>
          <div className="detail-row">
            <span className="label">Block Height:</span>
            <span className="value">{block.number.toLocaleString()}</span>
          </div>
          <div className="detail-row">
            <span className="label">Timestamp:</span>
            <span className="value">{formatTimestamp(block.timestamp)}</span>
          </div>
          <div className="detail-row">
            <span className="label">Transactions:</span>
            <span className="value highlight">{block.transactions.length} transactions</span>
          </div>
          <div className="detail-row">
            <span className="label">Miner:</span>
            <span className="value address">{block.miner}</span>
          </div>
        </div>

        {/* Block Hash Info */}
        <div className="detail-card hash-card">
          <h2>🔗 Hash Information</h2>
          <div className="detail-row">
            <span className="label">Block Hash:</span>
            <span className="value hash">{block.hash}</span>
          </div>
          <div className="detail-row">
            <span className="label">Parent Hash:</span>
            <span className="value hash">{block.parentHash}</span>
          </div>
          <div className="detail-row">
            <span className="label">Nonce:</span>
            <span className="value">{block.nonce}</span>
          </div>
        </div>

        {/* Gas Information */}
        <div className="detail-card gas-card">
          <h2>⛽ Gas Information</h2>
          <div className="detail-row">
            <span className="label">Gas Used:</span>
            <span className="value">{formatGas(block.gasUsed)}</span>
          </div>
          <div className="detail-row">
            <span className="label">Gas Limit:</span>
            <span className="value">{formatGas(block.gasLimit)}</span>
          </div>
          <div className="detail-row">
            <span className="label">Gas Usage:</span>
            <span className="value">
              <div className="progress-bar">
                <div 
                  className="progress-fill"
                  style={{ 
                    width: `${(block.gasUsed.toNumber() / block.gasLimit.toNumber() * 100).toFixed(1)}%` 
                  }}
                ></div>
              </div>
              <span className="percentage">
                {(block.gasUsed.toNumber() / block.gasLimit.toNumber() * 100).toFixed(1)}%
              </span>
            </span>
          </div>
          {block.baseFeePerGas && (
            <div className="detail-row">
              <span className="label">Base Fee:</span>
              <span className="value">{formatGwei(block.baseFeePerGas)} Gwei</span>
            </div>
          )}
        </div>

        {/* Technical Details */}
        <div className="detail-card tech-card">
          <h2>🔧 Technical Details</h2>
          <div className="detail-row">
            <span className="label">Difficulty:</span>
            <span className="value">{block.difficulty?.toLocaleString() || '0'}</span>
          </div>
          <div className="detail-row">
            <span className="label">Size:</span>
            <span className="value">{block._difficulty?.toNumber()?.toLocaleString() || 'N/A'} bytes</span>
          </div>
          <div className="detail-row">
            <span className="label">Extra Data:</span>
            <span className="value hash">{block.extraData}</span>
          </div>
        </div>

        {/* Merkle Roots */}
        <div className="detail-card roots-card">
          <h2>🌳 Merkle Roots</h2>
          <div className="detail-row">
            <span className="label">State Root:</span>
            <span className="value hash">{block.stateRoot}</span>
          </div>
          <div className="detail-row">
            <span className="label">Transactions Root:</span>
            <span className="value hash">{block.transactionsRoot}</span>
          </div>
          <div className="detail-row">
            <span className="label">Receipts Root:</span>
            <span className="value hash">{block.receiptsRoot}</span>
          </div>
        </div>
      </div>

      {/* Transactions List */}
      <div className="transactions-section">
        <div className="transactions-header">
          <h2>📜 Transactions ({block.transactions.length})</h2>
          <button 
            onClick={() => setShowTransactions(!showTransactions)}
            className="toggle-button"
          >
            {showTransactions ? 'Hide' : 'Show'} Transactions
          </button>
        </div>
        
        {showTransactions && (
          <div className="transactions-list">
            {block.transactions.length === 0 ? (
              <p className="no-transactions">No transactions in this block</p>
            ) : (
              block.transactions.map((txHash, index) => (
                <div 
                  key={txHash} 
                  className="transaction-item clickable"
                  onClick={() => history.push(`/tx/${txHash}`)}
                >
                  <span className="tx-index">#{index + 1}</span>
                  <span className="tx-hash">{txHash}</span>
                  <span className="tx-arrow">→</span>
                </div>
              ))
            )}
          </div>
        )}
      </div>
    </div>
  );
}

export default BlockDetails;
