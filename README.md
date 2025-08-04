# Web3 Wallet - Public Key Cryptography

A modern, secure web-based wallet application for managing seed phrases and generating public-private key pairs using cryptographic algorithms.

## ✨ Features

- **Seed Phrase Management**: Create, validate, and manage your seed phrases
- **Key Pair Generation**: Generate secure public-private key pairs from your seed phrase
- **Key Pair History**: View all generated key pairs with timestamps
- **Clear All Functionality**: Easily clear all data and start fresh
- **Mobile Responsive**: Works perfectly on desktop and mobile devices

## 🚀 Technologies Used

- **React 18** with TypeScript
- **Tailwind CSS** for styling
- **Lucide React** for beautiful icons
- **TweetNaCl** for cryptographic operations
- **BIP39** for mnemonic generation and validation
- **Ed25519 HD Key** for hierarchical deterministic key derivation

## 🛠️ Installation & Setup

1. **Clone the repository**
   ```bash
   git clone https://github.com/puranpalsingh/Public-private-keys
   cd Public-private-keys
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Start the development server**
   ```bash
   npm run dev
   ```

4. **Open your browser**
   Navigate to `http://localhost:5173`

## 📖 Usage

### Creating a Wallet
1. Enter your own seed phrase or let the app generate one for you
2. Click "Create Wallet" to validate and set your seed phrase
3. Your seed phrase will be displayed securely

### Generating Key Pairs
1. Once you have a seed phrase, click "Generate Keypair"
2. The app will generate a new public-private key pair
3. View the generated keys with timestamps
4. Generate multiple key pairs as needed

### Managing Your Data
- Use the "Clear All" button to reset everything and start fresh
- All key pairs are displayed with generation timestamps
- The latest key pair is always shown first

## 🔒 Security Features

- **Client-side Processing**: All cryptographic operations happen in your browser
- **No Data Storage**: Your seed phrases and keys are never stored on servers
- **Secure Key Generation**: Uses industry-standard cryptographic algorithms

## 🔐 Cryptographic Libraries

- **TweetNaCl**: High-security, easy-to-use cryptographic library for public-key encryption
- **BIP39**: Bitcoin Improvement Proposal for mnemonic phrase generation and validation
- **Ed25519 HD Key**: Hierarchical deterministic key derivation for secure key management
- **Solana Web3.js**: For Solana blockchain key pair generation and management


## 📁 Project Structure

```
src/
├── components/
│   ├── SeedPhraseInput.tsx
│   ├── currentSeedDisplay.tsx
│   └── keyPairsDisplay.tsx
├── utils/
│   └── crypto.ts
├── App.tsx
└── main.tsx
```

## 🚀 Building for Production

```bash
npm run build
```

The built files will be in the `dist` directory.



## 👨‍💻 Developer

**Designed and developed with ❤️ by Puranpal Singh**


