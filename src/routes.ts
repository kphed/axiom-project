export default (app: any) => {
  app.get('/compound/balances', async (_: any, res: any) => {
    const cTokens = [
      // cUSDCv3
      '0xc3d688b66703497daa19211eedff47f25384cdc3',
      // cWETHv3
      '0xa17581a9e3356d9a858b789d68b4d866e593ae94',
    ];
  });
};
