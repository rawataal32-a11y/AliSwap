
document.getElementById("app").innerHTML = `
<div style="font-family:Arial; text-align:center; padding:25px;">
  <h1>AliSwap</h1>
  <p>Decentralized Exchange</p>
  <p>Network: GIWA Sepolia</p>
  <p>Powered by Ammora SDK</p>

  <button id="connectWallet">
    Connect Wallet
  </button>

  <hr>

  <h2>Swap Tokens</h2>
  <input type="text" placeholder="Token yang dikirim">
  <br><br>
  <input type="number" placeholder="Jumlah token">
  <br><br>
  <button>Swap</button>
</div>
`;
