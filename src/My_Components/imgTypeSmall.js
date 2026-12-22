import GetUrlType from './getUrlType';

export default function ImgTypeSmall(props1)
{
    return(
        <>
        <img style={{width:'30px',height:'30px',/*padding:'2px'*/}} 
        src={GetUrlType(props1.fileName)} alt=""></img>
        </>
    );
}