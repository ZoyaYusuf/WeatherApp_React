import Card from '@mui/material/Card'; 
import CardContent from '@mui/material/CardContent';
import CardMedia from '@mui/material/CardMedia'; 
import Typography from '@mui/material/Typography';
import AcUnitIcon from '@mui/icons-material/AcUnit';
import ThunderstormIcon from '@mui/icons-material/Thunderstorm';
import SunnyIcon from '@mui/icons-material/Sunny';
import Brightness6Icon from '@mui/icons-material/Brightness6';

export default function ({info}) {
    const INIT_URL = "https://images.unsplash.com/photo-1722858343990-1604f540c15d?q=80&w=2070&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"
    const COLD = "https://images.unsplash.com/photo-1612208695882-02f2322b7fee?q=80&w=1974&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D";
    const HOT = "https://images.unsplash.com/photo-1561647784-2f9c43b07a0b?q=80&w=2070&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"
    const RAINY ="https://images.unsplash.com/photo-1534274988757-a28bf1a57c17?q=80&w=1035&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"
    return (
        <div>
            <h2>Weather Information</h2> 
            <Card sx={{ maxWidth: 445, marginLeft:5}}>
                <CardMedia
                    sx={{ height: 180 }}
                    image={info.humidity > 70 ? RAINY : info.temp < 15 ? COLD : info.temp > 30 ? HOT : INIT_URL} 
                    title="image of weather"
                />
                <CardContent sx={{ }}>
                    <Typography gutterBottom variant="h5" component="div">
                        {info.city}
                    </Typography>
                    <Typography gutterBottom variant="h5" component="div">
                        {info.humidity > 70 ? <ThunderstormIcon/> : info.temp < 15 ? <AcUnitIcon/> : info.temp > 30 ? <SunnyIcon/> : <Brightness6Icon/>} 
                    </Typography>
                    <Typography variant="body2" sx={{ color: 'text.secondary' }} component={'span'}>
                        <p>Tempurature : {info.temp}&deg;C</p>
                        <p>Humidity : {info.humidity}&deg;C</p>
                        <p>Minimum Temp : {info.min}&deg;C</p>
                        <p>Maximum Temp : {info.max}&deg;C</p> 
                        <p>Weather cab be described as <i>{info.weather}</i> and Feels like <b>{info.feelsLike}&deg;C</b></p>
                    </Typography>
                </CardContent> 
            </Card>
        </div>
    )
}