import { render } from "preact"
import { App } from './App';

export const startApp = () => {
    const appElement = document.getElementById('app')!;
    render(<App />, appElement);
}