import { useEffect, useState } from 'react';
import { useParams, useHistory } from 'react-router-dom';
import { alchemy } from '../alchemy';

function TransactionDetails() {
  const { txHash } = useParams();
  const history = useHistory();
  const [transaction, setTransaction] = useState(null);
  const [receipt, setReceipt] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    async function getTransactionDetails() {
      try {
        setLoading(true);
        setError('');
        
        // Fetch both transaction and receipt in parallel
        const [txData, txReceipt] = await Promise.all([
          alchemy.core.getTransaction(txHash),
          alchemy.core.getTransactionReceipt(txHash)
        ]);
        
        if (!txData) {
          setError('Transaction not found');
          setLoading(false);
          return;
        }
        
        setTransaction(txData);
        setReceipt(txReceipt);
        setLoading(false);
      } catch (err) {
        console.error('Error fetching transaction:', err);
        setError('Failed to fetch transaction details. Please check the transaction hash.');
        setLoading(false);
      }
    }

    getTransactionDetails();
  }, [txHash]);

  const formatEther = (wei) => {
    if (!wei) return '0';
    const num = typeof wei === 'object' ? wei.toString() : wei;
    return (parseInt(num) / 1e18).toFixed(6);
  };

  const formatGwei = (wei) => {
    if (!wei) return '0';
    const num = typeof wei === 'object' ? wei.toString() : wei;
    return (parseInt(num) / 1e9).toFixed(4);
  };

  const formatGas = (gas) => {
    if (!gas) return '0';
    const num = typeof gas === 'object' ? gas.toNumber() : gas;
    return num.toLocaleString();
  };

  const calculateTxFee = () => {
    if (!receipt || !transaction) return '0';
    const gasUsed = receipt.gasUsed.toNumber();
    const gasPrice = transaction.gasPrice ? transaction.gasPrice.toNumber() : 0;
    return (gasUsed * gasPrice / 1e18).toFixed(8);
  };

  if (loading) {
    return (
      <div className="loading-container">
        <div className="loader"></div>
        <p>Loading transaction details...</p>
      </div>
    );
  }

  if (error) {
    return (
      <div className="error-container">
        <h2>❌ Error</h2>
        <p>{error}</p>
        <button onClick={() => history.goBack()} className="back-button">
          ← Go Back
        </button>
      </div>
    );
  }

  const isSuccess = receipt && receipt.status === 1;

  return (
    <div className="transaction-details-container">
      <button onClick={() => history.goBack()} className="back-button">
        ← Go Back
      </button>
      
      <h1>📄 Transaction Details</h1>
      
      {/* Status Banner */}
      <div className={`status-banner ${isSuccess ? 'success' : 'failed'}`}>
        <span className="status-icon">{isSuccess ? '✅' : '❌'}</span>
        <span className="status-text">
          {isSuccess ? 'Transaction Successful' : 'Transaction Failed'}
        </span>
      </div>

      <div className="details-grid">
        {/* Transaction Overview */}
        <div className="detail-card overview-card">
          <h2>📋 Overview</h2>
          <div className="detail-row">
            <span className="label">Transaction Hash:</span>
            <span className="value hash">{transaction.hash}</span>
          </div>
          <div className="detail-row">
            <span className="label">Block Number:</span>
            <span 
              className="value clickable"
              onClick={() => history.push(`/block/${transaction.blockNumber}`)}
            >
              {transaction.blockNumber?.toLocaleString() || 'Pending'}
            </span>
          </div>
          <div className="detail-row">
            <span className="label">Block Hash:</span>
            <span className="value hash">{transaction.blockHash || 'Pending'}</span>
          </div>
          {receipt && (
            <div className="detail-row">
              <span className="label">Transaction Index:</span>
              <span className="value">{receipt.transactionIndex}</span>
            </div>
          )}
        </div>

        {/* Addresses */}
        <div className="detail-card addresses-card">
          <h2>👥 Addresses</h2>
          <div className="detail-row">
            <span className="label">From:</span>
            <span className="value address">{transaction.from}</span>
          </div>
          <div className="detail-row">
            <span className="label">To:</span>
            <span className="value address">
              {transaction.to || (
                <span className="contract-creation">📝 Contract Creation</span>
              )}
            </span>
          </div>
          {receipt && receipt.contractAddress && (
            <div className="detail-row">
              <span className="label">Contract Created:</span>
              <span className="value address">{receipt.contractAddress}</span>
            </div>
          )}
        </div>

        {/* Value & Fees */}
        <div className="detail-card value-card">
          <h2>💰 Value & Fees</h2>
          <div className="detail-row">
            <span className="label">Value:</span>
            <span className="value highlight">{formatEther(transaction.value)} ETH</span>
          </div>
          <div className="detail-row">
            <span className="label">Transaction Fee:</span>
            <span className="value">{calculateTxFee()} ETH</span>
          </div>
          <div className="detail-row">
            <span className="label">Gas Price:</span>
            <span className="value">{formatGwei(transaction.gasPrice)} Gwei</span>
          </div>
          {transaction.maxFeePerGas && (
            <div className="detail-row">
              <span className="label">Max Fee Per Gas:</span>
              <span className="value">{formatGwei(transaction.maxFeePerGas)} Gwei</span>
            </div>
          )}
          {transaction.maxPriorityFeePerGas && (
            <div className="detail-row">
              <span className="label">Max Priority Fee:</span>
              <span className="value">{formatGwei(transaction.maxPriorityFeePerGas)} Gwei</span>
            </div>
          )}
        </div>

        {/* Gas Information */}
        <div className="detail-card gas-card">
          <h2>⛽ Gas Information</h2>
          <div className="detail-row">
            <span className="label">Gas Limit:</span>
            <span className="value">{formatGas(transaction.gasLimit)}</span>
          </div>
          {receipt && (
            <>
              <div className="detail-row">
                <span className="label">Gas Used:</span>
                <span className="value">{formatGas(receipt.gasUsed)}</span>
              </div>
              <div className="detail-row">
                <span className="label">Gas Usage:</span>
                <span className="value">
                  <div className="progress-bar">
                    <div 
                      className="progress-fill"
                      style={{ 
                        width: `${(receipt.gasUsed.toNumber() / transaction.gasLimit.toNumber() * 100).toFixed(1)}%` 
                      }}
                    ></div>
                  </div>
                  <span className="percentage">
                    {(receipt.gasUsed.toNumber() / transaction.gasLimit.toNumber() * 100).toFixed(1)}%
                  </span>
                </span>
              </div>
              <div className="detail-row">
                <span className="label">Cumulative Gas Used:</span>
                <span className="value">{formatGas(receipt.cumulativeGasUsed)}</span>
              </div>
            </>
          )}
        </div>

        {/* Technical Details */}
        <div className="detail-card tech-card">
          <h2>🔧 Technical Details</h2>
          <div className="detail-row">
            <span className="label">Nonce:</span>
            <span className="value">{transaction.nonce}</span>
          </div>
          <div className="detail-row">
            <span className="label">Transaction Type:</span>
            <span className="value">
              {transaction.type === 0 && 'Legacy (Type 0)'}
              {transaction.type === 1 && 'Access List (Type 1)'}
              {transaction.type === 2 && 'EIP-1559 (Type 2)'}
              {transaction.type > 2 && `Type ${transaction.type}`}
            </span>
          </div>
          <div className="detail-row">
            <span className="label">Chain ID:</span>
            <span className="value">{transaction.chainId}</span>
          </div>
          {transaction.confirmations && (
            <div className="detail-row">
              <span className="label">Confirmations:</span>
              <span className="value highlight">{transaction.confirmations.toLocaleString()}</span>
            </div>
          )}
        </div>

        {/* Signature */}
        <div className="detail-card signature-card">
          <h2>🔐 Signature</h2>
          <div className="detail-row">
            <span className="label">V:</span>
            <span className="value">{transaction.v}</span>
          </div>
          <div className="detail-row">
            <span className="label">R:</span>
            <span className="value hash">{transaction.r}</span>
          </div>
          <div className="detail-row">
            <span className="label">S:</span>
            <span className="value hash">{transaction.s}</span>
          </div>
        </div>
      </div>

      {/* Input Data */}
      {transaction.data && transaction.data !== '0x' && (
        <div className="input-data-section">
          <h2>📝 Input Data</h2>
          <div className="input-data-box">
            <code>{transaction.data}</code>
          </div>
        </div>
      )}

      {/* Logs */}
      {receipt && receipt.logs && receipt.logs.length > 0 && (
        <div className="logs-section">
          <h2>📋 Event Logs ({receipt.logs.length})</h2>
          <div className="logs-list">
            {receipt.logs.map((log, index) => (
              <div key={index} className="log-item">
                <div className="log-header">
                  <span className="log-index">Log #{index}</span>
                  <span className="log-address">{log.address}</span>
                </div>
                <div className="log-topics">
                  <span className="label">Topics:</span>
                  {log.topics.map((topic, i) => (
                    <div key={i} className="topic-item">
                      <span className="topic-index">[{i}]</span>
                      <span className="topic-value">{topic}</span>
                    </div>
                  ))}
                </div>
                {log.data && log.data !== '0x' && (
                  <div className="log-data">
                    <span className="label">Data:</span>
                    <code>{log.data}</code>
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}

export default TransactionDetails;
