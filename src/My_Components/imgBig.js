import GetUrl from './getUrl';

export default function ImgBig(props1)
{
    return(
        <>
        <img style={{width:'550px',height:'550px',padding:'2px'}} 
        src={GetUrl(props1.fileName)} alt=""></img>
        </>
    );
}