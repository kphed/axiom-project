import errs from 'restify-errors';
import { publicClient } from './viem';
import { COMPOUND_TOKENS, MAINNET_BLOCKS_PER_DAY } from './constants';

export default (app: any) => {
  app.get('/compound/balances/:account', async (req: any, res: any) => {
    const { account } = req.params;

    if (!account || account.length !== 42)
      return res.send(new errs.BadRequestError('Invalid account'));

    const currentBlockNumber = await publicClient.getBlockNumber();

    // 7 day's worth of blocks which we'll query the user balance over.
    const balanceQueryBlocks = [...new Array(7)].map((_, index) => {
      return currentBlockNumber - MAINNET_BLOCKS_PER_DAY * BigInt(index);
    });

    // Create an object where the keys are the token addresses, and
    // values are a list of user token balances over the past 7 days.
    const balances: {
      [key: string]: BigInt[];
    } = COMPOUND_TOKENS.reduce(
      (acc, val) => ({
        ...acc,
        [val]: [],
      }),
      {}
    );

    for (let i = 0; i < COMPOUND_TOKENS.length; ++i) {
      for (let j = 0; j < balanceQueryBlocks.length; ++j) {
        balances[COMPOUND_TOKENS[i]].push();
      }
    }
  });
};
