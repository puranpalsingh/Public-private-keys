import { useState } from "react";
import type { Keypairs } from "../utils/crypto";

import { Check,Copy, Eye, EyeOff } from "lucide-react";

export function keyPairsDisplay({PublicKey, PrivateKey} : Keypairs) {
    const [showPrivateKey, setShowPrivateKey] = useState(false);
    const [copiedPublic, setCopiedPublic] = useState(false);
    const [copiedPrivate, setCopiedPrivate] = useState(false);

    const handleCopyPublic = async() => {
        try {
            await navigator.clipboard.writeText(PublicKey);
            setCopiedPublic(true);
            setTimeout(() => setCopiedPublic(false), 2000);

        } catch (err) {
            console.error('failed to copy public key : ', err);
        }
    };

    const handleCopyPrivate = async() => {
        try {
            await navigator.clipboard.writeText(PrivateKey);
             setCopiedPrivate(true);
            setTimeout(() => setCopiedPrivate(false),2000);
        }catch(err) {
            console.error('Failed to copy private Key: ', err);
        }
    }

    return (
        <div className="space-y-4">
            <div className="bg-gray-800 rounded-lg p-6 border-gray-700">
                <div className="flex items-centre justify-between mb-3">
                    <h3 className="text-lg font-semibold text-white">Public Key</h3>
                    <button 
                    onClick={handleCopyPublic}
                    className="p-2 text-gray-400 hover:text-white transition-colors rounded-md hover:bg-gray-700"
                    title = "copy public key">
                        {copiedPublic ? <Check size= {18} className = "text-green-400" /> : <Copy size={18}/>}
                    </button>
                </div>
                <div className="bg-gray-900 p-4 rounded-lg">
                    <p className="text-green-400 font-mono text-sm break-all leading-relaxed">
                        {PublicKey}
                    </p>
                </div>
                {copiedPublic && (
                    <p className="mt-2 text-green-400 text-sm">Public key copied!</p>
                )}
            </div>
            <div className="bg-gray-800 rounded-lg p-6 border border-gray-700">
                <div className="flex items-center justify-between mb-3">
                    <h3 className="text-lg font-semibold text-white">Private Key</h3>
                    <div className="flex gap-2">
                        <button 
                        onClick={() => setShowPrivateKey(!showPrivateKey)}
                        className = "p-2 text-gray-400 hover:text-white transition-colors rounded-md hover:bg-gray-700"
                        title= {showPrivateKey ? 'hide Private Key' : 'Show private Key'}
                        >
                          {showPrivateKey ? <EyeOff size= {18}/> : <Eye size={18}/>}
                            
                        </button>
                        <button onClick = {handleCopyPrivate}
                        className="p-2 text-gray-400 hover:text-white transtion-colors rounded-md hover:bg-gray-700">
                            {copiedPrivate ? <Check size={18} className="text-green-400"/> : <Copy size={18}/>}
                        </button>
                    </div>
                </div>
                <div className="bg-gray-900 p-4 rounded-lg">
                    <p className="text-red-400 font-mono text-sm break-all leading-relaxed">
                        {showPrivateKey ? PrivateKey : '•'.repeat(PrivateKey.length)}
                    </p>
                </div>
                {copiedPrivate && (
                    <p className="mt-2 text-green-400 text-sm">Private key copied!</p>
                 )}
            </div>
            
        </div>
    );
}