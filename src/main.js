import { appKit, wagmiAdapter } from "./config/appKit";
import { store } from "./store/appkitStore";
import { updateTheme, updateButtonVisibility } from "./utils/dom";
import { signMessage, sendTx, getBalance } from "./services/wallet";
import { initializeSubscribers } from "./utils/suscribers";
import { createAppKitWalletButton } from "@reown/appkit-wallet-button";

// Initialize subscribers
initializeSubscribers(appKit);

// Initial check
updateButtonVisibility(appKit.getIsConnectedState());

const wb = createAppKitWalletButton();

document
  .getElementById("email-wallet-button")
  ?.addEventListener("click", () => {
    if (wb.isReady) {
      wb.connect("email");
    } else {
      console.log("Wallet button is not ready");
    }
  });

document
  .getElementById("google-wallet-button")
  ?.addEventListener("click", () => {
    if (wb.isReady) {
      wb.connect("google");
    } else {
      console.log("Wallet button is not ready");
    }
  });

// Button event listeners
document
  .getElementById("open-connect-modal")
  ?.addEventListener("click", () => appKit.open());

document.getElementById("disconnect")?.addEventListener("click", () => {
  appKit.disconnect();
});

document.getElementById("switch-network")?.addEventListener("click", () => {
  const currentChainId = store.networkState?.chainId;
  appKit.switchNetwork(currentChainId === polygon.id ? mainnet : polygon);
});

document.getElementById("sign-message")?.addEventListener("click", async () => {
  const signature = await signMessage(
    store.eip155Provider,
    store.accountState.address
  );

  document.getElementById("signatureState").innerHTML = signature;
  document.getElementById("signatureSection").style.display = "";
});

document.getElementById("send-tx")?.addEventListener("click", async () => {
  const tx = await sendTx(
    store.eip155Provider,
    store.accountState.address,
    wagmiAdapter.wagmiConfig
  );

  document.getElementById("txState").innerHTML = JSON.stringify(tx, null, 2);
  document.getElementById("txSection").style.display = "";
});

document.getElementById("get-balance")?.addEventListener("click", async () => {
  const balance = await getBalance(
    store.eip155Provider,
    store.accountState.address,
    wagmiAdapter.wagmiConfig
  );

  document.getElementById("balanceState").innerHTML = balance + " ETH";
  document.getElementById("balanceSection").style.display = "";
});

// Set initial theme
updateTheme(store.themeState.themeMode);
