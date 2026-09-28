type Props = { fill: string; flip?: boolean };

export default function DiagonalDivider({ fill, flip = false }: Props) {
  return (
    <div style={{ lineHeight: 0, overflow: 'hidden' }}>
      <svg
        viewBox="0 0 1440 60"
        xmlns="http://www.w3.org/2000/svg"
        preserveAspectRatio="none"
        style={{ display: 'block', width: '100%', height: 'clamp(30px, 4vw, 60px)' }}
      >
        {flip
          ? <polygon points="0,60 1440,0 1440,60" fill={fill} />
          : <polygon points="0,0 1440,60 1440,60 0,60" fill={fill} />
        }
      </svg>
    </div>
  );
}
