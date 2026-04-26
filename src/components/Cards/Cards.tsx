import './Cards.css';
import { useEffect, useState } from 'react';
import { makeRequest, type FetchParams } from '../utils/makeRequest';
import { Card } from './Card/Card';
import { Form } from './Form/Form';

import renewButton from './assets/renewbutton.svg';

export interface ICard {
  id: number;
  content: string;
}

export interface Err {
  error: Error | string | undefined;
}

const URL = 'http://localhost:7070';

export const Cards = () => {
  const [cards, setCards] = useState<ICard[]>([]);
  const [url, setUrl] = useState('/notes');
  const [params, setParams] = useState<FetchParams>({method: 'GET'});
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState<boolean>(true);
  const errorMessage = error ? `Error: ${error}` : '';
  const loadMessage = loading ? `Loading...` : '';
  let message = '';
  const baseUrl = URL;

  if (cards.length === 0) {
    message = 'Заметок пока нет';
  }

  const onError = (error: string) => {

    console.log('Error:', error);
    setLoading(false);
    setError(error);
  }

  const onStatus = (status: number) => {

      if (status != 200 && status != 204) {
        console.log('Status:', status);
      }
      setUrl('/notes');
      setParams({method: 'GET'});
      setLoading(false);
  }

  const onData = (data: ICard[]) => {

    setCards(data);
    setLoading(false);
  }

  useEffect((() => {

    makeRequest({baseUrl, url, params, onError, onStatus, onData});
  }), [url, params, loading])

  return (
    <div className='cards-container'>
      <div className='cards-head'>
        <div className='cards-title'>Notes</div>
        <div className='cards-renew circle_btn'
          onClick = {() => {
            setUrl('/notes');
            setParams({method: 'GET'})
            setLoading(true);
          }}
        >
          <img src={renewButton} className='renew-btn_img'/>
        </div>
        <div className='message'>{loadMessage ? loadMessage : message}</div>
        <div className='error'>{errorMessage}</div>
      </div>
      <div className="cards-box">
        {cards.map((card) => <Card {...{...card, setUrl, setParams, setLoading}} key={card.id} />)}
      </div>
      <Form {...{ setUrl, setParams, setLoading }}/>
    </div>
  )
}