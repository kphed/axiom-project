import errs from 'restify-errors';
import { publicClient } from './viem';

export default (app: any) => {
  app.get('/compound/balances/:account', async (req: any, res: any) => {
    const { account } = req.params;

    if (!account || account.length !== 42)
      return res.send(new errs.BadRequestError('Invalid account'));

    const TOKENS = [
      // cUSDCv3.
      '0xc3d688b66703497daa19211eedff47f25384cdc3',
      // cWETHv3.
      '0xa17581a9e3356d9a858b789d68b4d866e593ae94',
    ];
  });
};
