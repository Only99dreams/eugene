const mono = require('./mono');
const monnify = require('./monnify');
const onepipe = require('./onepipe');

// Simple heuristic: use Mono by default (extend with receipt parsing)
exports.verify = async (reference, amount) => {
  try {
    let result = await mono.verify(reference, amount);
    if (result.success) return { ...result, provider: 'mono' };
  } catch (e) {}

  try {
    let result = await monnify.verify(reference, amount);
    if (result.success) return { ...result, provider: 'monnify' };
  } catch (e) {}

  try {
    let result = await onepipe.verify(reference, amount);
    if (result.success) return { ...result, provider: 'onepipe' };
  } catch (e) {}

  return { success: false, provider: 'none' };
};