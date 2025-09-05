class FlameProcessor extends AudioWorkletProcessor {
  constructor() {
    super();
    this._blownOut = Array(21).fill(false);
  }

  process(inputs, outputs, parameters) {
    const input = inputs[0];
    if (input.length > 0) {
      const channelData = input[0];
      let values = 0;
      for (let i = 0; i < channelData.length; i++) {
        values += Math.abs(channelData[i]);
      }
      const average = values / channelData.length;

      // Send average volume to main thread
      this.port.postMessage({ average });
    }
    return true;
  }
}

registerProcessor('flame-processor', FlameProcessor);
