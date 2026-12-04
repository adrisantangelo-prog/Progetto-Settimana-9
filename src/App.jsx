import { Component } from "react";
import { Container } from "react-bootstrap";
import MyNav from "./components/MyNav";
import TVShowsHeader from "./components/TVShowsHeadr";
import Gallery from "./components/Gallery";
import MyFooter from "./components/MyFooter";

class App extends Component {
  state = {
    searchQuery: "",
  };

  handleSearch = (query) => {
    this.setState({ searchQuery: query.trim() });
  };

  render() {
    return (
      <>
        <MyNav onSearch={this.handleSearch} />

        <Container fluid className="px-4">
          <TVShowsHeader />

          {this.state.searchQuery && (
            <Gallery
              key={this.state.searchQuery}
              title="Search results"
              search={this.state.searchQuery}
              showAll
            />
          )}

          <Gallery title="Harry Potter" search="harry potter" />
          <Gallery title="Avengers" search="avengers" />
          <Gallery title="Star Wars" search="star wars" />
        </Container>

        <MyFooter />
      </>
    );
  }
}

export default App;
