// @ts-check
//
// The line above enables type checking for this file. Various IDEs interpret
// the @ts-check directive. It will give you helpful autocompletion when
// implementing this exercise.

/**
 * Determines how long it takes to prepare a certain juice.
 *
 * @param {string} name
 * @returns {number} time in minutes
 */
export function timeToMixJuice(name) {
  let juices = ['Pure Strawberry Joy','Energizer','Green Garden','Tropical Island','All or Nothing']
    switch(name){
    case juices[0]:
      return 0.5;
    case juices[1]:
      return 1.5;
    case juices[2]:
      return 1.5;
    case juices[3]:
      return 3;
    case juices[4]:
      return 5;
    default:
      return 2.5;
    }
}

/**
 * Calculates the number of limes that need to be cut
 * to reach a certain supply.
 *
 * @param {number} wedgesNeeded
 * @param {string[]} limes
 * @returns {number} number of limes cut
 */
// small: 6; medium: 8; large: 10;
export function limesToCut(wedgesNeeded, limes) {
  let limesToCut = 0,wedges = 0,index = 0;
  
  if (wedgesNeeded != 0) {
     do {
    switch(limes[index]){
      case 'small':
        wedges += 6;
        limesToCut++;
        break;
      case 'medium':
        wedges += 8;
        limesToCut++;
        break;
      case 'large':
        wedges += 10;
        limesToCut++;
        break;
      default:
        return 0;
    }
    index++;
  } while (index < limes.length && wedges <= wedgesNeeded)
  return limesToCut;
  } else {
    return 0;
  }
}

/**
 * Determines which juices still need to be prepared after the end of the shift.
 *
 * @param {number} timeLeft
 * @param {string[]} orders
 * @returns {string[]} remaining orders after the time is up
 */
export function remainingOrders(timeLeft, orders) {
   let juices = ['Pure Strawberry Joy','Energizer','Green Garden','Tropical Island','All or Nothing']
  while (timeLeft > 0 && orders.length > 0) {
    switch(orders[0]){
    case juices[0]:
      orders.shift();  
      timeLeft -= 0.5;
      break;
    case juices[1]:
      orders.shift();  
      timeLeft -= 1.5;
      break;
    case juices[2]:
      orders.shift();  
      timeLeft -= 1.5;
        break;
    case juices[3]:
      orders.shift();  
      timeLeft -= 3;
        break;
    case juices[4]:
      orders.shift();  
      timeLeft -= 5;
        break;
    default:
      orders.shift();  
      timeLeft -= 2.5;
    }
  }
  return orders;
}
