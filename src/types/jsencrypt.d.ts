declare module 'jsencrypt' {
  export default class JSEncrypt {
    constructor(options?: { default_key_size?: number });
    setPublicKey(pubKey: string): void;
    setPrivateKey(privKey: string): void;
    encrypt(str: string): string | false;
    decrypt(str: string): string | false;
  }
}
