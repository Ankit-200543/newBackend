import React from "react";
import { useSelector } from "react-redux";

const Page1 = () => {
  const accessToken = useSelector(
    (state) => state.authorisation.accessToken
  );

  return (
    <div>
{accessToken ? (
  <h1>logged in</h1>
) : (
  <h1>not logged in</h1>
)}
    </div>
  );
};

export default Page1;