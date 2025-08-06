import { StyleSheet } from 'react-native';

import {
  responsiveHeight as hp,
  responsiveWidth as wp,
  responsiveFontSize as fp
} from "react-native-responsive-dimensions";

const styles = StyleSheet.create({
  container:{
        flex:1,
        alignItems:'center',
        justifyContent:'center',
        gap:20
    },
    smallText:{
        color:'#000000'
    }
});
export default styles;
