const func = async () => {
  const response = await window.versions.ping();
  return response;
}

const information = document.getElementById('info')
information.innerText = `This app is using Chrome (v${versions.chrome()}), Node.js (v${versions.node()}), and Electron (v${versions.electron()}).`
func().then(response => {
  information.innerText += ` Response from main process: ${response}`
});
