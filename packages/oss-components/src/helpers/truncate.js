import Helper from '@ember/component/helper';

export function truncateHelper(params) {
  const [string, numberOfCharacters] = params;
  const remainingString = (string || '').slice(0, numberOfCharacters);

  return remainingString === string ? string : `${remainingString}...`;
}

export default Helper.helper(truncateHelper);
