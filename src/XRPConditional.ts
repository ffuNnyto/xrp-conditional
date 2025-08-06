export class XRPConditional {
    randomPreimage(): Uint8Array {
        const arr = new Uint8Array(32);
        self.crypto.getRandomValues(arr);
        return arr;
    }

    async sha256(data: Uint8Array): Promise<Uint8Array> {
        const buffer = new ArrayBuffer(data.byteLength);
        const view = new Uint8Array(buffer);
        view.set(data.subarray(data.byteOffset, data.byteOffset + data.byteLength));

        const hashBuffer = await self.crypto.subtle.digest("SHA-256", buffer);
        return new Uint8Array(hashBuffer);
    }

    encodeFulfillment(preimage: Uint8Array): Uint8Array {
        const result = new Uint8Array(1 + 1 + 1 + 1 + 32);
        result[0] = 0xA0;
        result[1] = 0x22;
        result[2] = 0x80;
        result[3] = 0x20;
        result.set(preimage, 4);
        return result;
    }

    encodeCondition(hash: Uint8Array): Uint8Array {
        const result = new Uint8Array(1 + 1 + 1 + 1 + 32 + 1 + 1 + 1);
        result[0] = 0xA0;
        result[1] = 0x25;
        result[2] = 0x80;
        result[3] = 0x20;
        result.set(hash, 4);
        result[36] = 0x81;
        result[37] = 0x01;
        result[38] = 0x20;
        return result;
    }

    async generateConditionAndFulfillmentCryptoConditions() {
        const preimage = this.randomPreimage();
        const hash = await this.sha256(preimage);

        const fulfillment = this.encodeFulfillment(preimage);
        const condition = this.encodeCondition(hash);

        return {
            condition: this.toHex(condition),
            fulfillment: this.toHex(fulfillment),
            preimage: this.toHex(preimage)
        };
    }

    private toHex(data: Uint8Array): string {
        return Array.from(data)
            .map(b => b.toString(16).padStart(2, '0'))
            .join('')
            .toUpperCase();
    }
}
