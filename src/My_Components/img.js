import GetUrl from './getUrl';

export default function Img(props1)
{
    return(
        <>
        <img style={{width:'210px',height:'210px',padding:'2px'}} 
        src={GetUrl(props1.fileName)} alt=""></img>
        </>
    );
}