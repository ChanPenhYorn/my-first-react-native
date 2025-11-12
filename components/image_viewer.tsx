import { ImageSourcePropType, StyleSheet, View } from "react-native";

import { Image } from 'expo-image';

type Props = {
    imgSource: ImageSourcePropType;
    selectImage?: string
}

export default function ImageViewer({ imgSource, selectImage }: Props) {
    const imageSource = selectImage ? { uri: selectImage } : imgSource;
    return (
        <View>
            <Image source={imageSource} style={styles.image} />
        </View>
    );
}

const styles = StyleSheet.create({
    image: {
        width: 320,
        height: 440,
        borderRadius: 18,
    },
});
