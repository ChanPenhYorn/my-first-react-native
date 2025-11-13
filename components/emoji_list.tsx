import { FlatList, Image, ImageSourcePropType, Platform, Pressable, StyleSheet } from "react-native";

type Props = {
    onSelect: (image: ImageSourcePropType) => void;
    onCloseModal: () => void;
}


export default function EmojiList({ onSelect, onCloseModal }: Props) {

    const emojis = [
        require("@/assets/images/sticker/sticker-1.png"),
        require("@/assets/images/sticker/sticker-2.png"),
        require("@/assets/images/sticker/sticker-3.png"),
        require("@/assets/images/sticker/sticker-4.png"),
        require("@/assets/images/sticker/sticker-5.png"),
    ];

    return (
        <FlatList
            horizontal
            showsHorizontalScrollIndicator={Platform.OS === 'web'}
            data={emojis}
            contentContainerStyle={styles.listContainer}

            renderItem={({ item, index }) => (
                <Pressable onPress={() => onSelect(item)}>
                    <Image source={item} style={styles.image} />
                </Pressable>
            )}



        />
    );
}


const styles = StyleSheet.create({
    listContainer: {
        borderTopRightRadius: 10,
        borderTopLeftRadius: 10,
        paddingHorizontal: 20,
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
    },
    image: {
        width: 100,
        height: 100,
        marginRight: 20,
    },
});