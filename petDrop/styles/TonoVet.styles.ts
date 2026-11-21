
import { Dimensions, StyleSheet } from 'react-native';
import { Color, FontFamily, FontSize } from '../GlobalStyles';

const { width, height } = Dimensions.get('window');

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Color.colorFloralwhite,
  },

  scrollContainer: {
    paddingTop: height * 0.05,
    paddingBottom: height * 0.03,
  },

  pageTitle: {
    fontSize: FontSize.size_17xl,
    fontFamily: FontFamily.jsMathCmbx10,
    color: Color.colorCornflowerblue,
    textAlign: 'center',
    marginHorizontal: width * 0.05,
    marginBottom: height * 0.025,
  },

  videoSection: {
    width: '85%',
    alignSelf: 'center',
    marginTop: height * 0.015,
    marginBottom: height * 0.025,
  },

  videoTitle: {
    fontSize: FontSize.size_lg,
    fontFamily: FontFamily.jsMathCmbx10,
    fontWeight: 'bold',
    color: Color.colorCornflowerblue,
    marginBottom: height * 0.01,
  },
});

export default styles;
