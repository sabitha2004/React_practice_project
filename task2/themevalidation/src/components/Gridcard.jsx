import { useContext } from "react";
import { Card, Button } from "react-bootstrap";
import { ThemeContext } from "../context/UserContext.jsx";

function Gridcard({ title, subtitle, text, actionLabel, onAction }) {
  const { theme, changeBackground, changeTextColor, changeTextSize } =
    useContext(ThemeContext);

  const handleClick = () => {
    if (onAction === "background") {
      changeBackground();
    } else if (onAction === "color") {
      changeTextColor();
    } else if (onAction === "size") {
      changeTextSize();
    }
  };

  return (
    <Card
      className="p-3 text-center shadow"
      style={{
        backgroundColor: theme.bgColor,
        color: theme.textColor,
        fontSize: theme.textSize,
      }}
    >
      <Card.Body>
        <Card.Title>{title}</Card.Title>
        <Card.Subtitle className="mb-2">{subtitle}</Card.Subtitle>
        <Card.Text>{text}</Card.Text>

        <Button variant="dark" onClick={handleClick}>
          {actionLabel}
        </Button>
      </Card.Body>
    </Card>
  );
}

export default Gridcard;
