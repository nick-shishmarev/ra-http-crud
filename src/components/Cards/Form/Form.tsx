import { useState } from 'react';
import { type FetchParams } from '../../utils/makeRequest';
import './Form.css';

import goButton from '../assets/playbutton.svg';

export interface FormProps {
  setUrl: React.Dispatch<React.SetStateAction<string>>;
  setParams: React.Dispatch<React.SetStateAction<FetchParams>>;
  setLoading: React.Dispatch<React.SetStateAction<boolean>>;
}

export const Form = ({setUrl, setParams, setLoading}: FormProps) => {
  const [text, setText]  = useState('')

  return (
    <>
      <div className='form-header'>New note (up to 180 symbols)</div>
      <form className='form-card'>
        <div className='form-input_btn circle_btn'
          onClick={(e) => {
            e.preventDefault();
            
            if (text.length > 0) {
              setText('');
              setUrl('/notes');
              setParams({method: 'POST', body: JSON.stringify({id: 0, content: text})});
              setLoading(true);
            }
          }}
        >
          <div  className="go_btn"><img src={goButton}/></div>
        </div>
        <div className="form-input_text">
          <textarea 
            className="textarea"
            name="textarea"
            id="textarea"
            rows={7}
            value={text}
            maxLength={180}
            onChange={(e) => {
              setText(e.target.value);
            }}
          ></textarea>
        </div>
      </form>
    </>
  )
}
