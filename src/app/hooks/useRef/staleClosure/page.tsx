'use client'

import { count } from 'console';
import {  useEffect, useRef, useState } from 'react';

export default function Component() {
    const [count, setCount] = useState(0);
    const ref = useRef(null);
    useEffect(() => {
        console.log("Ref current value:", ref.current, count);
        ref.current = count;
    }, [count]);

    useEffect(() => {
        const interval = setInterval(() => {
          console.log("Current count value in interval:", ref.current);
            setCount(ref.current + 1);
        }, 1000);

        return () => clearInterval(interval);
    }, []);



  return (
    <>
<ChildComponent counter={count} />
    </>
  );
}

function ChildComponent({counter}) {
  return (
    <>
<h1>Child Component Counter {counter}</h1>
    </>
  );
}