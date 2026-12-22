export default function GetUrlType(fileName){
    return(
        require('../types images/'+fileName+'.png')
    );
}