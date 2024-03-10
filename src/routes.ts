import errs from 'restify-errors';
import { publicClient } from './viem';
import {
  COMPOUND_TOKENS,
  AAVE_TOKENS,
  MAINNET_BLOCKS_PER_DAY,
} from './constants';
import compound from './contracts/abi/compound.json';
import aave from './contracts/abi/aave.json';

const isValidAccount = (account: `0x${string}`) =>
  account && account.length === 42;

export default (app: any) => {
  app.get('/compound/balances/:account', async (req: any, res: any) => {
    const { account } = req.params;

    if (!isValidAccount(account)) {
      res.send(new errs.BadRequestError('Invalid account'));
    } else {
      try {
        const currentBlockNumber = await publicClient.getBlockNumber();

        // 7 day's worth of blocks which we'll query the user balance over.
        const balanceQueryBlocks = [...new Array(7)].map((_, index) => {
          return currentBlockNumber - MAINNET_BLOCKS_PER_DAY * BigInt(index);
        });

        // Create an object where the keys are the token addresses, and
        // values are a list of user token balances over the past 7 days.
        const balances: {
          [key: `0x${string}`]: BigInt[];
        } = COMPOUND_TOKENS.reduce(
          (acc, val) => ({
            ...acc,
            [val]: [],
          }),
          {}
        );

        for (let i = 0; i < COMPOUND_TOKENS.length; ++i) {
          for (let j = 0; j < balanceQueryBlocks.length; ++j) {
            const balance: any = await publicClient.readContract({
              address: COMPOUND_TOKENS[i],
              abi: compound,
              functionName: 'balanceOf',
              blockNumber: balanceQueryBlocks[j],
              args: [account],
            });

            balances[COMPOUND_TOKENS[i]].push(balance);
          }
        }

        res.json(balances);
      } catch (err) {
        res.send(new errs.BadRequestError(err));
      }
    }
  });

  app.get('/aave/balances/:account', async (req: any, res: any) => {
    const { account } = req.params;

    if (!isValidAccount(account)) {
      res.send(new errs.BadRequestError('Invalid account'));
    } else {
      try {
        const currentBlockNumber = await publicClient.getBlockNumber();

        // 7 day's worth of blocks which we'll query the user balance over.
        const balanceQueryBlocks = [...new Array(7)].map((_, index) => {
          return currentBlockNumber - MAINNET_BLOCKS_PER_DAY * BigInt(index);
        });

        // Create an object where the keys are the token addresses, and
        // values are a list of user token balances over the past 7 days.
        const balances: {
          [key: `0x${string}`]: BigInt[];
        } = AAVE_TOKENS.reduce(
          (acc, val) => ({
            ...acc,
            [val]: [],
          }),
          {}
        );

        for (let i = 0; i < AAVE_TOKENS.length; ++i) {
          for (let j = 0; j < balanceQueryBlocks.length; ++j) {
            const balance: any = await publicClient.readContract({
              address: AAVE_TOKENS[i],
              abi: aave,
              functionName: 'balanceOf',
              blockNumber: balanceQueryBlocks[j],
              args: [account],
            });

            balances[AAVE_TOKENS[i]].push(balance);
          }
        }

        res.json(balances);
      } catch (err) {
        res.send(new errs.BadRequestError(err));
      }
    }
  });
};
