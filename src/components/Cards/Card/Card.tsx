import './Card.css';
import type { FetchParams } from '../../utils/makeRequest';

import goButton from '../assets/form-x.svg';

export interface CardProps {
  id: number;
  content: string;
  setUrl: React.Dispatch<React.SetStateAction<string>>;
  setParams: React.Dispatch<React.SetStateAction<FetchParams>>;
  setLoading: React.Dispatch<React.SetStateAction<boolean>>;
}

export const Card = ({id, content, setUrl, setParams, setLoading}: CardProps) => {

  return (
    <div className="card">
      <div className="card-text">{content}</div>
      <div className="card-close_btn circle_btn" 
        data-id={id}
        onClick={() => {
          setUrl(`/notes/${id}`);
          setParams({method: 'DELETE'});
          setLoading(true);
        }}
      >
        {/* <div>&times;</div> */}
        <div  className="close_btn-img"><img src={goButton}/></div>
      </div>
      
    </div>
  )
}
