import { css } from "styled-components";

export default css`
  * {
    margin: 0;
    padding: 0;
    box-sizing: border-box;
  }

  body {
    width: 100%;
    margin: 0;
    height: 100%;
    /* font-family: "Golos Text", sans-serif; */
    background: #ffff;
    overflow-y: auto;
  }

  p {
    margin: 0;
  }

  ul {
    margin: 0;
  }

  h1 {
    margin: 0;
  }

  div {
    box-sizing: border-box;
  }

  button:focus,
  a:focus,
  input:focus {
    outline: none;
  }

  a {
    text-decoration: none;
  }

  .ant-form-item {
    && {
      margin-bottom: 0;
    }
  }
`;
