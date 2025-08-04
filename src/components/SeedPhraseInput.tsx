
interface inputPar {
    value : string;
    onChange : (value: string) => void;
    onSubmit : () => void;
    isValid : boolean | null;

};
export default function SeedPhraseInput({value, onChange, onSubmit, isValid} : inputPar) {
    
    return (
        <div className="space-y-4">
            <div className="space-y-2">
            <label htmlFor="seedphrase" className="block text-sm font-medium text-gray-300">
                Enter Seed Phrase (12 or 24 words)
            </label>

            <div className="relative">
                <textarea 
                id = "seedphrase"
                value = {value}
                onChange = {(e) => onChange(e.target.value)}
                placeholder="Enter your seed phrase or leave empty to generate a new one..."
                className= {`w-full p-4 pr-12 rounded-lg bg-gray-800 border-2 text-white placeholder-gray-400 resize-none transition all duration-200 ${
                    isValid == false ? 'border-red-500 focus: border-red-400'
                    : isValid == true ?
                    'border-green-500 focus:border-red-400' : 'border-gray-600 focus:ring-2 focus : ring-purple-500/20'
                }` }
                rows = {3} 
                />
                   
                
            </div> 
            {isValid == false && (
                <p className="text-red-400 text-sm">
                    Invalid Seed Phrase.
                </p>
            )}
            {isValid === true && (
          <p className="text-green-400 text-sm">
            Valid seed phrase detected.
          </p>
        )}
            </div>
            <button
        onClick={onSubmit}
        className="w-full bg-gradient-to-r from-purple-600 to-blue-600 hover:from-purple-700 hover:to-blue-700 text-white font-semibold py-3 px-6 rounded-lg transition-all duration-200 transform hover:scale-[1.02] focus:outline-none focus:ring-2 focus:ring-purple-500/50"
      >
        Generate Wallet
      </button>
        </div>
    )
}