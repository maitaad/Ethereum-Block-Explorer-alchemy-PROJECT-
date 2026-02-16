# 🔍 Ethereum Block Explorer

A modern, beautiful Ethereum Block Explorer built with React and the Alchemy SDK. Browse blocks, search by block number or hash, and explore transaction details on the Ethereum Mainnet.

![Ethereum Block Explorer](https://img.shields.io/badge/Ethereum-Block%20Explorer-blue)
![React](https://img.shields.io/badge/React-17.0.2-61dafb)
![Alchemy SDK](https://img.shields.io/badge/Alchemy%20SDK-2.2.3-purple)

## ✨ Features

### 🏠 Home Page
- **Latest Blocks**: View the 10 most recent blocks on Ethereum Mainnet
- **Block Information**: See block number, hash, transaction count, gas used, and timestamp
- **Search Functionality**: Search for any block by block number or block hash
- **Click to Explore**: Click on any block to view its full details

### 📦 Block Details Page
- **Block Overview**: Block height, timestamp, transaction count, and miner address
- **Hash Information**: Block hash, parent hash, and nonce
- **Gas Information**: Gas used, gas limit, usage percentage with visual progress bar, and base fee
- **Technical Details**: Difficulty, size, and extra data
- **Merkle Roots**: State root, transactions root, and receipts root
- **Transaction List**: Expandable list of all transactions in the block (clickable)

### 📄 Transaction Details Page
- **Status Banner**: Visual indicator showing if transaction succeeded or failed
- **Transaction Overview**: Hash, block number, block hash, and transaction index
- **Addresses**: From/To addresses, contract creation detection
- **Value & Fees**: ETH value, transaction fee, gas price, and EIP-1559 fee details
- **Gas Information**: Gas limit, gas used, usage percentage, and cumulative gas
- **Technical Details**: Nonce, transaction type, chain ID, and confirmations
- **Signature**: V, R, S values
- **Input Data**: Raw transaction input data (if present)
- **Event Logs**: All event logs with topics and data

## 🚀 Getting Started

### Prerequisites
- Node.js (v14 or higher)
- npm or yarn
- An Alchemy API key

### Installation

1. **Clone the repository**
   ```bash
   git clone https://github.com/alchemyplatform/blockexplorer.git
   cd blockexplorer
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Create an Alchemy API key**
   
   If you don't have one, create a free Alchemy API key at [Alchemy Dashboard](https://docs.alchemy.com/reference/api-overview?a=eth-bootcamp).

4. **Set up environment variables**
   
   Create a `.env` file in the root directory:
   ```sh
   REACT_APP_ALCHEMY_API_KEY=YOUR_ALCHEMY_API_KEY
   ```
   
   > ⚠️ **Note**: Never expose your API key in production. This setup is for development/learning purposes only.

5. **Start the development server**
   ```bash
   npm start
   ```

6. **Open the app**
   
   Visit [http://localhost:3000](http://localhost:3000) in your browser.

## 🛠️ Tech Stack

- **Frontend**: React 17
- **Routing**: React Router DOM v5
- **Blockchain API**: Alchemy SDK
- **Styling**: Custom CSS with modern design

## 📁 Project Structure

```
blockexplorer/
├── public/
│   └── index.html
├── src/
│   ├── pages/
│   │   ├── Home.js              # Home page with block list & search
│   │   ├── BlockDetails.js      # Block details page
│   │   └── TransactionDetails.js # Transaction details page
│   ├── alchemy.js               # Alchemy SDK configuration
│   ├── App.js                   # Main app with routing
│   ├── App.css                  # All styles
│   └── index.js                 # Entry point
├── .env                         # Environment variables (create this)
├── package.json
└── README.md
```

## 🎨 Screenshots

The app features a beautiful dark theme with:
- Gradient backgrounds
- Glowing accents in cyan and green
- Smooth hover animations
- Responsive design for all screen sizes

## 📚 Learn More

- [Alchemy SDK Documentation](https://docs.alchemy.com/reference/alchemy-sdk-quickstart?a=eth-bootcamp)
- [Alchemy API Overview](https://docs.alchemy.com/reference/api-overview?a=eth-bootcamp)
- [React Documentation](https://reactjs.org/)
- [Etherscan](https://etherscan.io/) - Reference block explorer

## 🔮 Future Enhancements

Ideas for expanding the project:
- Account/wallet balance lookup page
- NFT metadata viewer
- Token transfer history
- Real-time block updates with WebSockets
- Transaction pending status tracking
- Gas price tracker

## 📄 License

This project is open source and available under the [MIT License](LICENSE).

---

Built with ❤️ using [Alchemy](https://www.alchemy.com/)
