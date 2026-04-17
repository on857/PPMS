import forge from 'node-forge';

export const generateKeyPair = () => {
  const keypair = forge.pki.rsa.generateKeyPair({ bits: 2048 });
  const publicKey = forge.pki.publicKeyToPem(keypair.publicKey);
  const privateKey = forge.pki.privateKeyToPem(keypair.privateKey);
  return { publicKey, privateKey };
};

export const signData = (data: string, privateKeyPem: string) => {
  const privateKey = forge.pki.privateKeyFromPem(privateKeyPem);
  const md = forge.md.sha256.create();
  md.update(data, 'utf8');
  const signature = privateKey.sign(md);
  return forge.util.encode64(signature);
};

export const verifySignature = (data: string, signature64: string, publicKeyPem: string) => {
  const publicKey = forge.pki.publicKeyFromPem(publicKeyPem);
  const signature = forge.util.decode64(signature64);
  const md = forge.md.sha256.create();
  md.update(data, 'utf8');
  return publicKey.verify(md.digest().bytes(), signature);
};
