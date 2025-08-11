import { createBrowserRouter, RouterProvider } from "react-router-dom";
import Root from "./page/Root";
import Office from "./page/Office";
import Page2 from "./page/Page2";
import './App.css';
import Page2 from './page/Page2'
import Page3 from './page/Page3'
import Page4 from './page/Page4'
import Page5 from './page/Page5'
import Page6 from './page/Page6'

const router = createBrowserRouter([
  {
    path: "/",
    element: <Root />,
    children: [
      { index: true, element: <Office /> },
      { path: "page2", element: <Page2 /> },
      { path: "page3", element: <Page3 /> },
      { path: "page4", element: <Page4 /> },
      { path: "page5", element: <Page5 /> },
      { path: "page6", element: <Page6 /> },
      { path: "office", element: <Office /> }  // 사무실 링크 처리용
    ],
  },
]);


function App() {
  return <RouterProvider router={router} />;
}

export default App;
