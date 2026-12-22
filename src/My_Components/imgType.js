import GetUrlType from './getUrlType';

export default function ImgType(props1)
{
    return(
        <>
        <img style={{width:'100px',height:'100px',padding:'2px'}} 
        src={GetUrlType(props1.fileName)} alt=""></img>
        </>
    );
}