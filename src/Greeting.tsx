import React from 'react';

/**
 * STEPS TAKEN TO CONVERT CODE 01 TO TYPESCRIPT:
 * 
 * 1. Identify Props: Analyzed the component and identified that it receives a 'name' prop.
 * 2. Define Interface: Created a TypeScript interface called 'GreetingProps' to define 
 *    the expected shape and data types of the incoming props.
 * 3. Type the Prop: Defined 'name' strictly as a 'string' inside the interface.
 * 4. Apply Interface: Applied the 'GreetingProps' interface to the functional component 
 *    using React.FC (Functional Component) generic type. This ensures TypeScript will 
 *    throw an error if someone tries to pass a number or boolean to 'name'.
 */

// Step 2 & 3: Define the interface for the props
interface GreetingProps {
  name: string; 
}

// Step 4: Type the component using React.FC and the defined interface
const Greeting: React.FC<GreetingProps> = ({ name }) => {
  return <div>Hello, {name}!</div>;
};

export default Greeting;