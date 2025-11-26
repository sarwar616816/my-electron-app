module.exports = {
  // ...
  makers: [
    {
      name: '@electron-forge/maker-squirrel',
      
      config: {
        description: "My awesome Electron application",
        certificateFile: './cert.pfx',
        certificatePassword: process.env.CERTIFICATE_PASSWORD
      }
    }
  ]
  // ...
}