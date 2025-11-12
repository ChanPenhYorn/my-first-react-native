import { ImageSourcePropType, StyleSheet, View } from "react-native";


const PlaceHolderImage = require("@/assets/images/background-image.png");

import * as ImagePicker from 'expo-image-picker';
import { useState } from "react";

import Button from "@/components/button";
import CircleButton from "@/components/circle_button";
import EmojiList from "@/components/emoji_list";
import EmojiPicker from "@/components/emoji_picker";
import EmojiSticker from "@/components/emoji_sticker";
import IconButton from "@/components/icon_button";
import ImageViewer from "@/components/image_viewer";
import { GestureHandlerRootView } from 'react-native-gesture-handler';


export default function Index() {

  const [selectImage, setSelectImage] = useState<string | undefined>(undefined);
  const [showAppOptions, setShowAppOptions] = useState(false);
  const [isModalVisible, setIsModalVisible] = useState(false);
  const [pickedEmoji, setPickedEmoji] = useState<ImageSourcePropType | undefined>(undefined);


  const pickImageAsync = async () => {

    let result = await ImagePicker.launchImageLibraryAsync({
      mediaTypes: ["images"],
      allowsEditing: true,
      aspect: [4, 3],
      quality: 1,
    });

    if (!result.canceled) {

      setSelectImage(result.assets[0].uri);
      setShowAppOptions(true);

    } else {
      alert('You did not select any image.');
    }
  }

  const onReset = () => {
    // setSelectImage(undefined);
    setShowAppOptions(false);
  }

  const onAddSticker = () => {
    setIsModalVisible(true);
  }

  const onCloseModal = () => {
    setIsModalVisible(false);
  }

  const onSaveImageAsync = () => {

  }



  return (
    <GestureHandlerRootView style={styles.container}>
      <View style={styles.imageContainer}>
        <ImageViewer imgSource={PlaceHolderImage} selectImage={selectImage} />
        {pickedEmoji && (
          <EmojiSticker imageSize={40} stickerSource={pickedEmoji} />
        )}
      </View>
      {
        showAppOptions ? (
          <View>
            <View style={styles.optionsContainer}>
              <View style={styles.optionsRow}>
                <IconButton icon="refresh" label="Reset" onPress={onReset} />
                <CircleButton onPress={onAddSticker} />
                <IconButton icon="save-alt" label="Save" onPress={onSaveImageAsync} />
              </View>
            </View>
          </View>
        ) : (
          <View style={styles.footerContainer}>
            <Button label="Choose a photo" theme="secondary" onPress={async () => {
              pickImageAsync();

            }} />
            <Button label="Use this photo" onPress={() => setShowAppOptions(true)} />
          </View>
        )
      }

      <EmojiPicker isVisible={isModalVisible} onClose={onCloseModal} children={
        <EmojiList onSelect={setPickedEmoji} onCloseModal={onCloseModal} />
      }>

      </EmojiPicker>

    </GestureHandlerRootView>




  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#25292e',
    alignItems: 'center',
  },
  imageContainer: {
    flex: 1,
  },
  footerContainer: {
    flex: 1 / 3,
    alignItems: 'center',
  },
  optionsContainer: {
    // position: 'absolute',
    // alignItems: 'center',
    bottom: 80,
  },
  optionsRow: {
    alignItems: 'center',
    flexDirection: 'row',
  },
});