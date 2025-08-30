
import { useEffect, useState, useRef, RefObject } from 'react';

const useDraggable = (
  targetRef: RefObject<HTMLElement>, 
  handleRef: RefObject<HTMLElement>
) => {
  const [isDragging, setIsDragging] = useState(false);
  const positionRef = useRef({ x: 0, y: 0 });
  const offsetRef = useRef({ x: 0, y: 0 });

  useEffect(() => {
    const target = targetRef.current;
    const handle = handleRef.current || target;

    if (!target || !handle) return;

    // Center the element initially
    const { innerWidth, innerHeight } = window;
    const { offsetWidth, offsetHeight } = target;
    target.style.transform = `translate(-50%, -50%)`;
    target.style.left = `${innerWidth / 2}px`;
    target.style.top = `${innerHeight / 2}px`;
    positionRef.current = { x: innerWidth / 2, y: innerHeight / 2 };


    const onMouseDown = (e: MouseEvent) => {
      setIsDragging(true);
      const rect = target.getBoundingClientRect();
      offsetRef.current = {
        x: e.clientX - rect.left,
        y: e.clientY - rect.top,
      };
      
      // Since we use translate(-50%, -50%), we need to adjust the offset
      // But a simpler way is just to calculate position from clientX/Y
      // directly. We'll set the position based on the top-left corner.
      positionRef.current = {
          x: target.offsetLeft,
          y: target.offsetTop,
      }
      
      offsetRef.current = {
          x: e.clientX - target.offsetLeft,
          y: e.clientY - target.offsetTop
      }
    };

    const onMouseMove = (e: MouseEvent) => {
      if (!isDragging) return;
      e.preventDefault();

      positionRef.current = {
        x: e.clientX - offsetRef.current.x,
        y: e.clientY - offsetRef.current.y,
      };

      // We'll remove the translate and set top/left directly
      target.style.transform = 'none';
      target.style.left = `${positionRef.current.x}px`;
      target.style.top = `${positionRef.current.y}px`;
    };

    const onMouseUp = () => {
      setIsDragging(false);
    };

    handle.addEventListener('mousedown', onMouseDown);
    document.addEventListener('mousemove', onMouseMove);
    document.addEventListener('mouseup', onMouseUp);

    return () => {
      handle.removeEventListener('mousedown', onMouseDown);
      document.removeEventListener('mousemove', onMouseMove);
      document.removeEventListener('mouseup', onMouseUp);
    };
  }, [isDragging, targetRef, handleRef]);
};

export default useDraggable;
