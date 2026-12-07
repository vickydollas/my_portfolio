import { Link } from "react-router-dom";
import { motion as Motion } from "framer-motion";

function NotFound() {
  return (
    <Motion.section
      className='min-h-[calc(100dvh-89px)] pt-32 px-5 md:px-25 bg-bg pb-20 flex flex-col items-center justify-center gap-6 text-center'
      initial={{ opacity: 0, y: 40 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.8 }}
    >
      <span className='text-[96px] md:text-[140px] font-bold leading-none text-primary'>
        404
      </span>
      <h1 className='font-bold text-3xl md:text-5xl text-textColor'>
        Page not found
      </h1>
      <p className='text-textColor-muted text-base md:text-lg max-w-md leading-7'>
        The page you&apos;re looking for doesn&apos;t exist or has been moved.
      </p>
      <Link
        to='/'
        className='bg-primary px-4 py-2 rounded-4xl flex gap-6 items-center text-bg'
      >
        <span className='text-base font-semibold'>Back to Home</span>
        <span className='bg-textColor rounded-full p-2 text-xl flex items-center justify-center'>
          &rarr;
        </span>
      </Link>
    </Motion.section>
  );
}

export default NotFound;
