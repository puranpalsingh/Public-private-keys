import nacl from 'tweetnacl'
import { generateMnemonic, mnemonicToSeedSync,validateMnemonic } from "bip39"
import { derivePath } from 'ed25519-hd-key'
import { Keypair } from '@solana/web3.js'

export interface Keypairs {
    PublicKey : string,
    PrivateKey : string
};

export function generateseedPhrase() : string {
    const newMnemoic = generateMnemonic(128);

    console.log(newMnemoic);

    return newMnemoic;

}

export function validateSeedPhrase(mnemonic : string) : boolean {
    try {
        validateMnemonic(mnemonic);
        return true;
    } catch(err) {
        return false;
    }
}



export function generatePairs (mnemonic : string, walletIndex: number) : Keypairs {
    if(!validateMnemonic(mnemonic)) {
        throw new Error("please enter the valid memonic");
    }
    const seed = mnemonicToSeedSync(mnemonic);

    const path = `m/44'/501'/${walletIndex}'/0'`;
    const seedHex = Buffer.from(seed).toString("hex");
    const derivedPath = derivePath(path, seedHex).key;
    const secret = nacl.sign.keyPair.fromSeed(derivedPath).secretKey; 
    const keyPair = Keypair.fromSecretKey(secret);

   return {
        PublicKey : keyPair.publicKey.toBase58(),
        PrivateKey : Buffer.from(secret).toString('base64')
   }
}


