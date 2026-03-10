import { useState, useEffect } from "react";

function Toast({ text , trigger}) {
  const [isShow, setIsShow] = useState(false);


  useEffect(() => {
    setIsShow(true);
    const timer = setTimeout(() => setIsShow(false), 3000);
    return () => clearTimeout(timer);
  }, [trigger]);

  return isShow && <div className="toast">{text}</div>;
}

export default Toast;
