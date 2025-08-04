import { Eye, EyeOff,Copy,Check } from "lucide-react";
import { useState } from "react";




interface display {
    seedPhrase : string;
}

export function CurrentSeedDisplay({seedPhrase} : display) {
    const [showSeed, setShowSeed] = useState(false);
    const [copied, setCopied] = useState(false);

    const handleCopy  = async () => {
        try {
            await navigator.clipboard.writeText(seedPhrase);
            setCopied(true);
            setTimeout(() => setCopied(false), 2000);

        } catch(err) {
            console.error('failed to copy : ',err);
        }
    }

    const words = seedPhrase.split(' ');

    return (
        <div className="bg-gray-800 rounded-lg p-6 border-gray-700">
            <div className="flex items-center justify-between mb-4">
            <h3 className="text-lg font-semibold text-white">Current Seed Phrase</h3>
                <div className="flex gap-2">
                    <button onClick={() => setShowSeed(!showSeed)}
                        className="p-2 text-gray-400 hover:text-white transition-colors runded-md hover:bg-gray-700"
                        title={showSeed ? 'Hide seed phrase' : 'Show seed phrase'}>
                            {showSeed ? <EyeOff size={18}/> : <Eye size={18}/>}
                        </button>
                        <button
                        onClick={handleCopy}
                        className="p-2 text-gray-400 hover:text-white transition-colors rounded-md hover:bg-gray-700"
                        title="Copy to clipboard"
                    >
                        {copied ? <Check size={18} className="text-green-400" /> : <Copy size={18} />}
                    </button>
                    
                </div>
            </div>
            <div className="grid grid-cols-3 md:grid-cols-4 gap-2">
                {words.map((word,index) => (
                    <div key={index} className="bg-gray-700 p-2 rounded text-center text-sm font-mono"> 
                    <span className="text-gray-400 text-xs block">
                        {index+1} </span>
                        <span className="text-white">
                        {showSeed ? word : '•'.repeat(word.length)} </span></div>
                ))}
            </div>
            {copied && (
                <p className="mt-3 text-green-400 text-sm text-centre">Seed phrase copied</p>
            )}
        </div>
    )
}