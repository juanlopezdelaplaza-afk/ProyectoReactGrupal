import Button from "../components/Button.jsx"

export default function Buttons() {
    const rectagularBtn = {
    text: "hola",
    variant: "rectangular"
  }
  const circularBtn ={
    text: "🤠",
    variant: "circular"
  }
  const bubbleBtn = {
    text: "Explorar",
    variant: "bubble",
  }
  const simpleBtn = {
    text: "🤠",
    variant: "simple",
  }
  
  return (
    <>
      <Button {...rectagularBtn} />
      <Button {...circularBtn} />
      <Button {...bubbleBtn} />
      <Button {...simpleBtn} />
    </>
  )
}