# import json
# import pandas as pd
# import tensorflow as tf
# import numpy as np
# from sklearn.model_selection import train_test_split
# from sklearn.preprocessing import LabelEncoder
# from tensorflow.keras.utils import to_categorical
# from tensorflow.keras import Sequential
# from tensorflow.keras.layers import Dense
# from tensorflow.keras.models import load_model

# print("TensorFlow version:", tf.__version__)

# # 1. Leer JSON
# with open("dataset.json", "r") as f:
#     data = json.load(f)
    
# # 2. Convertir a DataFrame
# df = pd.DataFrame(data)

# # 3. Transponer y resetear índice
# df = df.T.reset_index()

# # Si 'label' está como fila, convertirla en columna
# if "label" not in df.columns and "label" in df["index"].values:
#     df["label"] = df[df["index"] == "label"].iloc[0, 1:]

# # Quitar filas que no son sensores ni datos
# df = df[df["index"].str.startswith("sensor")].reset_index(drop=True)

# print("Columnas finales:", df.columns.tolist())
# print(df.head())

# # 4. Verificar columnas necesarias
# expected_cols = ["ax", "ay", "az", "gx", "gy", "gz", "label"]
# missing = [col for col in expected_cols if col not in df.columns]

# if missing:
#     raise ValueError(f"Faltan columnas en el dataset: {missing}")

# # 5. Separar entradas y etiquetas
# # X = df[["ax", "ay", "az", "gx", "gy", "gz"]].values
# # y = df["label"].values

# # Seleccionar solo columnas de sensores
# sensor_cols = ["ax", "ay", "az", "gx", "gy", "gz"]

# # Convertir a float y rellenar NaN con 0
# X = df[sensor_cols].astype(float).fillna(0).values

# # Etiquetas
# y = df["label"].values


# # 6. Codificar etiquetas
# encoder = LabelEncoder()
# y_encoded = encoder.fit_transform(y)
# y_onehot = to_categorical(y_encoded)

# # 7. Separar en entrenamiento y prueba
# X_train, X_test, y_train, y_test = train_test_split(X, y_onehot, test_size=0.2, random_state=42)

# # 8. Crear red neuronal
# model = Sequential([
#     Dense(128, activation='relu', input_shape=(X.shape[1],)),
#     Dense(64, activation='relu'),
#     Dense(32, activation='relu'),
#     Dense(y_onehot.shape[1], activation='softmax')
# ])

# print("Modelo creado correctamente ✅")

# model.compile(optimizer='adam', loss='categorical_crossentropy', metrics=['accuracy'])

# # 9. Entrenar
# model.fit(X_train, y_train, epochs=50, batch_size=16, validation_split=0.2)

# # 10. Evaluar
# loss, acc = model.evaluate(X_test, y_test)
# print(f"Precisión: {acc*100:.2f}%")

# # 11. Guardar modelo
# model.save("modelo_letra_A.h5")

# # Ejemplo de lectura de sensor
# nuevo_dato = np.array([["ax", "ay", "az", "gx", "gy", "gz"]])  # valores obtenidos del ESP32
# prediccion = model.predict(nuevo_dato)
# letra = prediccion.argmax(axis=1)
# print("Predicción:", letra)


