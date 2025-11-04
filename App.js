/**
 * 
 * <div id="parent">
 *    <div id="child">
 *       <h1>I am H 1 tag</h1>
 *       <h2> I am h2 </h2>
 *    </div>
 * </div>
 * 
 *  ReACT element(object)=== HTML(Browser understands)
 * 
 * Its craeting objects
 */ 
 
 const parent= React.createElement(
      "div",
       {id :"parent"},
       React.createElement("div",{id: "child"},[
         React.createElement("h1",{},"I am H1 tag"),
         React.createElement("h2",{},"I am H2 tag"),
            React.createElement("h3",{},"I am H2 tag"),
         ]),
         React.createElement("div",{id: "child2"},[
         React.createElement("h1",{},"I am H1 tag"),
         React.createElement("h2",{},"I am H2 tag"),
            React.createElement("h3",{},"I am H2 tag"),
         ]),
      );


      // JSX


      console.log(parent); // object

//  const heading=React.createElement(
//     "h1",
//     {id: "heading"},
//     "Hello World "
//     );// --------------------------creating a react element
    console.log(parent);// object

    const root=ReactDOM.createRoot(document.getElementById("root"));// creating a root

    root.render(parent); //rendering the heading inside the root