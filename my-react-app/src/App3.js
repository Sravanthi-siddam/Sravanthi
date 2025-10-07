import React,{Component} from 'react';
import './App3.css';
class App3 extends Component{
    constructor(props){
        super(props);
        this.state={
            count:0
        };
        this.handleClick=this.handleClick.bind(this);
    }
    handleClick(){
        this.setState({count:this.state.count+1});
    }
    render()
    {
        return(
            <div className='abc'>
                <h1>Counter App</h1>
                <p>count:{this.state.count}</p>
                <button onClick={this.handleClick}>Increment</button>
            </div>
        );
    }
}
export default App3;