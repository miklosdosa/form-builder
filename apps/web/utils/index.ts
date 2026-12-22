import lodash from 'lodash';

function getObjectValue(object: object, path: string): any {
  return lodash.get(object, path);
}

export { getObjectValue };