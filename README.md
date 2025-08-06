# xrp-conditional

Generate XRP Ledger `PREIMAGE-SHA-256` crypto conditions and fulfillments for use in escrows.

## Installation

```bash
npm install xrp-conditional
```

## Usage

```ts
import { XRPConditional } from 'xrp-conditional';

async function example() {
  const xrpConditional = new XRPConditional();
  const result = await xrpConditional.generateConditionAndFulfillmentCryptoConditions();

  console.log('Condition:', result.condition);
  console.log('Fulfillment:', result.fulfillment);
  console.log('Preimage:', result.preimage);
}

example();
```

## License

MIT
