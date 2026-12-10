import { Dropdown } from "react-bootstrap";
import { BsGridFill, BsGrid3X3GapFill  } from "react-icons/bs";

const TVShowsHeader = ({ title = 'TV Shows' }) => (
  <div className="d-flex align-items-center justify-content-between my-4">
    <div className="d-flex align-items-center gap-4">
      <h2 className="mb-0">{title}</h2>
            <Dropdown>
                <Dropdown.Toggle variant="outline-light" size="sm" className="rounded-0">
                    Genres
                </Dropdown.Toggle>
                <Dropdown.Menu>
                    <Dropdown.Item href="#" >Comedy</Dropdown.Item>
                    <Dropdown.Item href="#" >Drama</Dropdown.Item>
                    <Dropdown.Item href="#" >Thriller</Dropdown.Item>
                </Dropdown.Menu>
            </Dropdown>  
        </div>
        <div className="d-flex gap-3 FS-4">
            <BsGridFill />
            <BsGrid3X3GapFill />
        </div>
    </div>
)

export default TVShowsHeader