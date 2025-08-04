import { useState } from "react"
import SeedPhraseInput from "./components/SeedPhraseInput";
import { CurrentSeedDisplay } from "./components/currentSeedDisplay";
import { keyPairsDisplay as KeyPairsDisplay } from "./components/keyPairsDisplay";
import { generateseedPhrase, validateSeedPhrase, generatePairs } from "./utils/crypto";

import { Trash2 } from "lucide-react";
interface Keypairs {
  publicKey : string,
  privateKey : string,
  timestamp : number,
};


function App() {
  
  const [inputSeedPhrase, setInputSeedPhrase] = useState('');
  const [currentSeedPhrase, setCurrentSeedPhrase] = useState('');
  const [isValid, setIsValid] = useState<boolean | null>(null);
  const [isGenerating, setIsGenerating] = useState(false);
  const [Keypair, setKeypairs] = useState<Keypairs[]>([]);

  function handleSeedPhrase() {
    let seed = inputSeedPhrase.trim();

    if(!seed) {
      if(currentSeedPhrase) {
        seed = currentSeedPhrase;
      }
      else {
        seed = generateseedPhrase();
      }
    }

    const valid = validateSeedPhrase(seed);
    setIsValid(valid);
    if(valid) {
      setCurrentSeedPhrase(seed);
      setInputSeedPhrase('');
    }
  }

   function handleGenerateKeypair () {
    if(!currentSeedPhrase) return;

    setIsGenerating(true);

    try {
      const keyvalue =  generatePairs(currentSeedPhrase,Keypair.length);

      const keypairwithTimestamp = {
        publicKey: keyvalue.PublicKey,
        privateKey: keyvalue.PrivateKey,
        timestamp: Date.now()
      };

      setKeypairs(prev => [keypairwithTimestamp, ...prev]);
    } catch (error) {
      console.error('Failed to generate keypair:', error);
    } finally {
      setIsGenerating(false);
    }
  }

  function handleClearAll() {
    setCurrentSeedPhrase('');
    setKeypairs([]);
    setInputSeedPhrase('');
    setIsValid(null);
  }


  return <div>
    <div className="min-h-screen bg-gradient-to-br from-gray-900 via-purple-900 to-gray-900">
      <div className="container mx-auto px-4 py-8">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-8">
            <h1 className="text-4xl font-bold text-white mb-2">
              Wallet Public Private Key
            </h1>
            <p className="text-gray-300">
              Manage your seed Phrase and generate secure Keypairs
            </p>
          </div>

          <div className="grid gap-6">
            {!currentSeedPhrase ? (
              <div className="bg-gray-800/50 backdrop-blur-sm rounded-xl p-6 border border-greay-700/5">
                <h2 className="text-4xl font-semibold text-white mb-4 flex items-center gap-2">
                  Create Your Wallet
                  </h2>  
                  <SeedPhraseInput 
                  value = {inputSeedPhrase}
                  onChange={setInputSeedPhrase}
                  onSubmit={handleSeedPhrase}
                  isValid = {isValid}/>
                  
              </div>
            ) : (<div className="bg-gray-800/50 backdrop-blur-sm rounded-xl p-6 border border-gray-700/50">
              <CurrentSeedDisplay seedPhrase = {currentSeedPhrase}/>
                <div className="mt-6">
                  <button onClick={handleGenerateKeypair}
                  disabled={isGenerating}
                  className="w-full bg-gradient-to-r from-green-600 to-emerald-600 hover:from-green-700 hover:to-emerald-700 disabled:from-gray-600 disabled:to-gray-600 text-white font-semibold py-3 px-6 rounded-lg transition-all duration-200 transform hover:scale-[1.02] disabled:hover:scale-100 focus:outline-none focus:ring-2 focus:ring-green-500/50">
                   {isGenerating ? (
                      <span className="flex items-center justify-center gap-2">
                        <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                        Generating...
                      </span>
                    ) : (
                       Keypair.length > 0 ? 'Generate Another Keypair' : 'Generate Keypair'
                    )}
                  </button>
                </div>
                  <div className="space-y-4 mt-6">
                    {Keypair.map((keyPair, index) =>(
                      <div className="bg-gray-800/50 backdrop-blur-sm rounded-xl p-6 border border-gray-700/50">
                      <h2 className="text-xl font-semibold text-white mb-4 flex items-center justify-between">
                        <span>
                        {index === 0 ? 'Latest Keypair' : `Keypair #${Keypair.length - index}`}
                        </span>
                        <span className=" text-sm text-gray-400 font-normal">
                          {new Date(keyPair.timestamp).toLocaleTimeString()}
                        </span>
                      </h2>
                      <KeyPairsDisplay PublicKey= {keyPair.publicKey}
                      PrivateKey= {keyPair.privateKey}/>
                    </div>
                  ))}
                </div>
                  {(currentSeedPhrase || Keypair.length > 0) && (
              <div className="flex justify-center mt-6">
                <button
                  onClick={handleClearAll}
                  className="bg-gradient-to-r from-red-600 to-pink-600 hover:from-red-700 hover:to-pink-700 text-white font-semibold py-3 px-8 rounded-lg transition-all duration-200 transform hover:scale-[1.02] focus:outline-none focus:ring-2 focus:ring-red-500/50 flex items-center gap-2"
                >
                  <Trash2 size={18} />
                  Clear All
                </button>
              </div>
            )}
              </div>)}
                
              
          </div>
        </div>
      </div>
      
      {/* Footer */}
      <div className="text-center py-6 mt-8">
        <p className="text-gray-400 text-base">
          Designed and developed with ❤️ by{" "}
          <span className="text-purple-400 font-medium">Puranpal Singh</span>
        </p>
      </div>
    </div>
  </div>
  
}

export default App

