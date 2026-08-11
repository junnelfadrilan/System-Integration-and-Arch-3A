
import React, { Component } from 'react';
import './ContentRating.css';

class ContentRating extends Component {
  constructor() {
    super();
    this.state = {
      like:0,
      dislike:0,
      handislike: () => {
        this.setState((prevstate) =>({ dislike: prevstate.dislike + 2 }));
      },
      handlike: () => {
        this.setState((prevstate) =>({ like: prevstate.like + 2 }));
      }
    };

  }
  render() {
    return (
     <>
     <h1>Text Content Rating</h1>

     <div className="content-rating">
      <p>Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's standard dummy text ever since 1966, when designers at Letraset and James Mosley, the librarian at St Bride Printing Library in London, took a 1914 Cicero translation and scrambled it to make dummy text for Letraset's Body Type sheets. It has survived not only many decades, but also the leap into electronic typesetting, remaining essentially unchanged. It was popularised thanks to these sheets and more recently with desktop publishing software like Aldus PageMaker and Microsoft Word including versions of Lorem Ipsum.</p>
      <div className="rating-buttons">
        <button className="like-button" onClick={this.state.handlike}>Like {this.state.like}</button>
        <button className="dislike-button" onClick={this.state.handislike}>Dislike  {this.state.dislike}</button>
      </div>
     </div>
      
     </>
    );
  }
}

export default ContentRating;
