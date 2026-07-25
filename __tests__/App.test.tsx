import React from 'react';
import ReactTestRenderer from 'react-test-renderer';
import App from '../App';

test('renders App root without crashing', async () => {
  await ReactTestRenderer.act(() => {
    ReactTestRenderer.create(<App />);
  });
});
