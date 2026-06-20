import React, { Component } from 'react';

/**
 * STEPS TAKEN TO CONVERT CODE 02 TO TYPESCRIPT:
 * 
 * 1. Identify State: Analyzed the class component and identified the 'count' state variable.
 * 2. Define State Interface: Created 'CounterState' interface and typed 'count' as a 'number'.
 * 3. Define Props Interface: Created an empty 'CounterProps' interface. (Even if a class 
 *    component has no props, it is best practice in TS to define an empty interface or use 'object').
 * 4. Type the Class: Passed both interfaces as generic types to the React.Component class 
 *    like this: Component<CounterProps, CounterState>. This enforces type safety across the class.
 * 5. Type the State Property: Explicitly typed the class's 'state' property using the 'CounterState' interface.
 * 6. Type the Method: Typed the 'increment' arrow function. Since it takes no arguments and 
 *    returns nothing, it is typed as (): void =>. (Note: Using an arrow function automatically 
 *    binds 'this' to the component, preventing context loss).
 * 7. Bug Fix (ASI): In the original JS code, 'return' and '(' were on separate lines. This causes 
 *    JavaScript/TypeScript Automatic Semicolon Insertion (ASI) to return 'undefined'. I moved the 
 *    parenthesis to the same line as 'return' to fix this syntax error.
 */

// Step 2: Define the interface for the component's state
interface CounterState {
  count: number; 
}

// Step 3: Define the interface for props (empty in this case)
interface CounterProps {}

// Step 4: Extend React.Component and pass the generic types <Props, State>
class Counter extends Component<CounterProps, CounterState> {
  
  // Step 5: Initialize state with the correct types defined in CounterState
  state: CounterState = {
    count: 0
  };

  // Step 6: Type the increment method (takes no args, returns void)
  increment = (): void => {
    this.setState({ count: this.state.count + 1 });
  };

  render() {
    // Step 7: Fixed the return statement syntax to prevent ASI bugs
    return (
      <div>
        <p>Count: {this.state.count}</p>
        <button onClick={this.increment}>Increment</button>
      </div>
    );
  }
}

export default Counter;